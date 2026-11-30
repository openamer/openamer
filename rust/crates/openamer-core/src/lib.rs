//! openamer-core — the first building block of the OpenAmer Rust core.
//!
//! This is deliberately small. It proves the *composition*: an episodic memory
//! store that uses the `openamer-embed` crate to do real semantic recall. It is
//! the template for how every later crate (state store, scheduler, skills,
//! mesh) will be built: one measured, tested module at a time, beside the
//! untouched Python original.

use openamer_embed::{cosine, embed_new, Vector};

/// One episodic memory entry.
#[derive(Clone, Debug)]
pub struct Episode {
    pub id: u64,
    pub text: String,
    pub vector: Vector,
}

/// In-memory store of episodes with cosine-similarity recall.
#[derive(Default)]
pub struct EpisodeStore {
    episodes: Vec<Episode>,
    next_id: u64,
}

impl EpisodeStore {
    pub fn new() -> Self {
        Self {
            episodes: Vec::new(),
            next_id: 1,
        }
    }

    /// Embed and append a text; returns the new episode id.
    pub fn add(&mut self, text: &str) -> u64 {
        let id = self.next_id;
        self.next_id += 1;
        self.episodes.push(Episode {
            id,
            text: text.to_string(),
            vector: embed_new(text),
        });
        id
    }

    pub fn len(&self) -> usize {
        self.episodes.len()
    }

    pub fn is_empty(&self) -> bool {
        self.episodes.is_empty()
    }

    /// Top-k episodes by cosine similarity to the query, best first.
    pub fn search(&self, query: &str, top_k: usize) -> Vec<(u64, f64)> {
        let qv = embed_new(query);
        let mut scored: Vec<(u64, f64)> = self
            .episodes
            .iter()
            .map(|e| (e.id, cosine(&qv, &e.vector)))
            .collect();
        scored.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap_or(std::cmp::Ordering::Equal));
        scored.truncate(top_k);
        scored
    }

    pub fn get(&self, id: u64) -> Option<&Episode> {
        self.episodes.iter().find(|e| e.id == id)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn add_assigns_increasing_ids() {
        let mut s = EpisodeStore::new();
        assert_eq!(s.add("a"), 1);
        assert_eq!(s.add("b"), 2);
        assert_eq!(s.len(), 2);
        assert!(!s.is_empty());
    }

    #[test]
    fn search_ranks_related_text_above_unrelated() {
        let mut s = EpisodeStore::new();
        let mem_id = s.add("how do i save memories permanently");
        s.add("completely unrelated topic about cooking pasta");

        let hits = s.search("save memories permanently", 2);
        assert_eq!(hits.len(), 2);
        assert_eq!(
            hits[0].0, mem_id,
            "the related episode must rank first: got {:?}",
            hits
        );
        assert!(hits[0].1 > hits[1].1, "related score must exceed unrelated");
    }

    #[test]
    fn search_on_empty_store_is_empty() {
        let s = EpisodeStore::new();
        assert!(s.search("anything", 5).is_empty());
    }

    #[test]
    fn get_returns_inserted_episode() {
        let mut s = EpisodeStore::new();
        let id = s.add("hello world");
        let e = s.get(id).expect("episode present");
        assert_eq!(e.id, id);
        assert_eq!(e.text, "hello world");
    }
}
