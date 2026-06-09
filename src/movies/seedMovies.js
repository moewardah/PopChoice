import movies from './movies';
import { jina, supabase } from '../lib/config';
/*import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 750,
    chunkOverlap: 0,
})*/

function createDocs() {
  const docs = movies.map((m) => ({
    pageContent: `Title: ${m.title}\nRelease Year: ${m.releaseYear}\n\n${m.content}`,
    metadata: { title: m.title, releaseYear: m.releaseYear },
  }));
  return docs;
}

async function embedDocs(docs) {
  const response = await jina.embeddings.create({
    model: import.meta.env.VITE_JINA_MODEL,
    input: docs.map((d) => d.pageContent),
  });
  return response.data.map((emb) => emb.embedding);
}

function buildRows(docs, embeddings) {
  return docs.map((doc, i) => {
    return {
      description: doc.pageContent,
      embedding: embeddings[i],
    };
  });
}

async function storeMovies(rows) {
  const { error } = await supabase.from('movies').insert(rows);
  if (error) throw new Error(error.message);
}

async function seedMovies() {
  try {
    const docs = createDocs();
    const embeddings = await embedDocs(docs);
    const rows = buildRows(docs, embeddings);
    await storeMovies(rows);
    console.log('movies has been seeded');
  } catch (error) {
    console.log('error seeding movies ', error.message);
  }
}

seedMovies();
