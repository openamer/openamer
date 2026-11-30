// openamer-embed — CLI: throughput benchmark + behavioural selftest for the embedding core.

use openamer_embed::{cosine, embed, embed_new, norm, rand_text, DIM};

fn selftest() -> i32 {
    let mut fails = 0;

    // 1. Determinism: same text -> same vector.
    let a = embed_new("wie speichere ich erinnerungen dauerhaft");
    let b = embed_new("wie speichere ich erinnerungen dauerhaft");
    let det = a == b;
    println!("determinism (same text == same vec): {}", det);
    if !det {
        fails += 1;
    }

    // 2. L2 norm ~ 1.0 for non-empty text.
    let n = norm(&a);
    let norm_ok = (n - 1.0).abs() < 1e-9;
    println!("l2-norm non-empty = {:.12}  ok: {}", n, norm_ok);
    if !norm_ok {
        fails += 1;
    }

    // 3. Empty text -> zero vector.
    let z = embed_new("");
    let empty_ok = z.iter().all(|&x| x == 0.0);
    println!("empty text -> zero vector: {}", empty_ok);
    if !empty_ok {
        fails += 1;
    }

    // 4. Semantic ordering: similar pairs must score higher than unrelated.
    let pairs: [(&str, &str, &str, &str); 4] = [
        ("wie speichere ich erinnerungen dauerhaft", "erinnerungen dauerhaft speichern", "completely unrelated topic about cooking pasta", "quantum physics calculation"),
        ("python installieren windows", "python installation windows", "completely unrelated topic about cooking pasta", "quantum physics calculation"),
        ("ollema embeddings", "ollama embedding", "completely unrelated topic about cooking pasta", "quantum physics calculation"),
        ("openamer agent memory", "openamer agent gedaechtnis", "cooking pasta recipe", "quantum physics calculation"),
    ];
    for (x, y, p, q) in pairs {
        let sim = cosine(&embed_new(x), &embed_new(y));
        let unrel = cosine(&embed_new(p), &embed_new(q));
        let ok = sim > unrel;
        println!("similar {:.3} > unrelated {:.3}  ok: {}   ('{}' <-> '{}')", sim, unrel, ok, x, y);
        if !ok {
            fails += 1;
        }
    }

    println!("--- selftest: {} check(s) failed ---", fails);
    fails
}

fn bench() {
    let n_texts: usize = 400;
    let texts: Vec<String> = (0..n_texts).map(|i| rand_text(120, 1 + i as u64)).collect();

    let mut v = [0.0f64; DIM];
    embed(&texts[0], &mut v); // warm-up

    let t = std::time::Instant::now();
    let mut sink = 0.0f64;
    for s in &texts {
        embed(s, &mut v);
        sink += v[0];
    }
    let d = t.elapsed().as_secs_f64();
    println!(
        "{} texts in {:.4}s -> {:.0} emb/s (Rust, release)  [sink {:.3}]",
        n_texts, d, n_texts as f64 / d, sink
    );
}

fn main() {
    if std::env::args().any(|a| a == "--selftest") {
        std::process::exit(selftest().min(125));
    }
    bench();
}
