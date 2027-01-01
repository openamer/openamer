import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { DesktopTeamPanel, validTeamRegistry } from './team-panel'

const getOpenAmerConfigRecord = vi.fn()
const saveOpenAmerConfig = vi.fn()
const setEnvVar = vi.fn()
const getEnvVars = vi.fn()

vi.mock('@/openamer', () => ({
  getEnvVars: () => getEnvVars(),
  getOpenAmerConfigRecord: () => getOpenAmerConfigRecord(),
  saveOpenAmerConfig: (...args: unknown[]) => saveOpenAmerConfig(...args),
  setEnvVar: (...args: unknown[]) => setEnvVar(...args)
}))

beforeEach(() => {
  getOpenAmerConfigRecord.mockResolvedValue({ model: { provider: 'custom' } })
  saveOpenAmerConfig.mockResolvedValue({ ok: true })
  setEnvVar.mockResolvedValue({ ok: true })
  getEnvVars.mockResolvedValue({})
})

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('validTeamRegistry', () => {
  it('accepts owner/name dataset ids and dataset URLs', () => {
    expect(validTeamRegistry('damir/team-registry')).toBe(true)
    expect(validTeamRegistry('https://huggingface.co/datasets/damir/team-registry')).toBe(true)
    expect(validTeamRegistry('https://huggingface.co/datasets/damir/team-registry/resolve/main')).toBe(true)
  })

  it('rejects empty, bare names and non-dataset URLs', () => {
    expect(validTeamRegistry('')).toBe(false)
    expect(validTeamRegistry('team-registry')).toBe(false)
    expect(validTeamRegistry('https://huggingface.co/spaces/damir/team')).toBe(false)
  })
})

describe('DesktopTeamPanel', () => {
  it('keeps Connect disabled until the registry is a valid dataset id', async () => {
    render(<DesktopTeamPanel onBack={vi.fn()} onSaved={vi.fn()} />)
    await waitFor(() => expect(getEnvVars).toHaveBeenCalled())
    const connect = screen.getByRole('button', { name: 'Connect team' }) as HTMLButtonElement

    expect(connect.disabled).toBe(true)

    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: 'not-a-dataset' } })

    expect(screen.getByText('Enter a Hugging Face dataset id (owner/name) or a dataset URL.')).toBeTruthy()
    expect(connect.disabled).toBe(true)

    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: 'damir/team-registry' } })

    expect(connect.disabled).toBe(false)
  })

  it('saves the team block into the config record and the token to the env', async () => {
    render(<DesktopTeamPanel onBack={vi.fn()} onSaved={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: ' damir/team-registry ' } })
    fireEvent.change(screen.getByLabelText('Node name'), { target: { value: 'laptop-1' } })
    fireEvent.click(screen.getByRole('button', { name: 'vision' }))
    fireEvent.change(screen.getByLabelText(/Hugging Face token/), { target: { value: 'hf_test' } })
    fireEvent.click(screen.getByRole('button', { name: 'Connect team' }))

    await waitFor(() => {
      expect(saveOpenAmerConfig).toHaveBeenCalledOnce()
    })

    expect(saveOpenAmerConfig.mock.calls[0][0]).toEqual({
      model: { provider: 'custom' },
      team: { enabled: true, registry_repo: 'damir/team-registry', node_name: 'laptop-1', role: 'vision' }
    })
    expect(setEnvVar).toHaveBeenCalledWith('HF_TOKEN', 'hf_test')
    expect(await screen.findByText('Team registry connected')).toBeTruthy()
  })

  it('does not touch the env when no token was entered', async () => {
    render(<DesktopTeamPanel onBack={vi.fn()} onSaved={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: 'damir/team-registry' } })
    fireEvent.click(screen.getByRole('button', { name: 'Connect team' }))

    await waitFor(() => {
      expect(saveOpenAmerConfig).toHaveBeenCalledOnce()
    })

    expect(setEnvVar).not.toHaveBeenCalled()
    expect(saveOpenAmerConfig.mock.calls[0][0]).toEqual({
      model: { provider: 'custom' },
      team: { enabled: true, registry_repo: 'damir/team-registry', node_name: '', role: '' }
    })
  })

  it('prefills from an existing team block and reuses an HF_TOKEN already set', async () => {
    getOpenAmerConfigRecord.mockResolvedValue({
      team: { enabled: true, node_name: 'old-node', registry_repo: 'damir/old-team', role: 'training' }
    })
    getEnvVars.mockResolvedValue({ HF_TOKEN: { is_set: true } })

    render(<DesktopTeamPanel onBack={vi.fn()} onSaved={vi.fn()} />)

    expect(await screen.findByDisplayValue('damir/old-team')).toBeTruthy()
    expect(screen.getByDisplayValue('old-node')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'training' }).getAttribute('aria-pressed')).toBe('true')
    expect(await screen.findByText('HF_TOKEN is already set — leave empty to reuse it.')).toBeTruthy()
  })

  it('Back returns without saving', async () => {
    const onBack = vi.fn()

    render(<DesktopTeamPanel onBack={onBack} onSaved={vi.fn()} />)
    await waitFor(() => expect(getEnvVars).toHaveBeenCalled())
    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: 'damir/team-registry' } })
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(onBack).toHaveBeenCalledOnce()
    expect(saveOpenAmerConfig).not.toHaveBeenCalled()
  })

  it('surfaces a save failure instead of claiming success', async () => {
    saveOpenAmerConfig.mockRejectedValue(new Error('gateway down'))

    render(<DesktopTeamPanel onBack={vi.fn()} onSaved={vi.fn()} />)
    fireEvent.change(screen.getByLabelText('Registry dataset'), { target: { value: 'damir/team-registry' } })
    fireEvent.click(screen.getByRole('button', { name: 'Connect team' }))

    expect(await screen.findByText('gateway down')).toBeTruthy()
    expect(screen.queryByText('Team registry connected')).toBeNull()
  })
})
