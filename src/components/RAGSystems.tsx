import { motion } from 'framer-motion'

const focusAreas = [
  {
    title: 'Chunking strategy',
    desc: 'Document structure matters. We split on semantic boundaries, not arbitrary token counts, so retrieval actually finds the right passage.',
  },
  {
    title: 'Embedding choice',
    desc: 'Different embedding models suit different corpora. We test and benchmark rather than defaulting to whatever ships in the demo.',
  },
  {
    title: 'Citation & attribution',
    desc: 'Every answer traces back to a source. Users can verify; auditors can trace. No hallucination hiding behind confident prose.',
  },
  {
    title: 'Evaluation pipelines',
    desc: 'We build question sets, watch coverage and accuracy over time, and catch regressions before users do.',
  },
  {
    title: 'Freshness management',
    desc: 'Documents go stale. We build ingestion pipelines that keep the index current without manual re-uploads.',
  },
]

export default function RAGSystems() {
  return (
    <section className="section rag-section">
      <div className="container">
        <div className="rag-layout">

          <motion.div
            className="rag-header"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">RAG Knowledge Systems</span>
            <h2 className="section-title">
              The boring parts of<br />retrieval, done right.
            </h2>
            <p className="section-sub">
              Retrieval pipelines that ground AI responses in your own documents.
              We focus on the unsexy parts most demos skip — chunking strategy,
              embedding choice, citation, evaluation, and freshness.
            </p>
          </motion.div>

          <div className="rag-areas">
            {focusAreas.map((f, i) => (
              <motion.div
                key={f.title}
                className="rag-area"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-4%' }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="rag-area-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="rag-area-body">
                  <h4 className="rag-area-title">{f.title}</h4>
                  <p className="rag-area-desc">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
