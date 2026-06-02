# Northstar Intelligence

Northstar is a polished RAG-powered enterprise assistant prototype for searching large, messy collections of local documents. It retrieves relevant sources, answers operational questions, and exposes the evidence behind each response through ranked source cards and clickable citations.

> Built as a showcase-ready static web experience. No backend, API key, or installation is required.

## Live Demo

GitHub Pages: `https://risingsummit.github.io/rag-enterprise-assistant/`

![Northstar enterprise assistant answer view](northstar-answer.png)

## Highlights

- Searches a seeded enterprise corpus of contracts, policies, audit findings, architecture notes, and supplier-risk documents
- Produces grounded responses with ranked evidence and clickable citations
- Supports follow-up questions and source previews
- Filters the document library in real time
- Adds local `.txt`, `.md`, `.csv`, `.json`, and `.html` files without uploading them anywhere
- Adapts to desktop, tablet, and mobile layouts

## Example Questions

- Which vendor contracts need attention this quarter?
- Summarize our remote access requirements.
- What are the critical findings from the security audit?

## Run Locally

Open `index.html` directly in a browser, or serve this directory with a static web server:

```powershell
python -m http.server 8765
```

Then visit `http://127.0.0.1:8765`.

## Deployment

The static showcase is deployed automatically to GitHub Pages from `main` with GitHub Actions.

## How It Works

Northstar keeps its retrieval loop intentionally lightweight for a zero-setup portfolio demo:

1. Documents are indexed locally in the browser.
2. The user question is normalized into search terms.
3. Sources are scored by matching terms and enterprise-topic signals.
4. The assistant presents a grounded response with numbered citations.
5. Clicking a citation opens the underlying source preview.

## Privacy

Uploaded files stay in the browser session. Nothing is transmitted to a server.

## Preview

![Northstar enterprise assistant landing view](northstar-preview.png)
