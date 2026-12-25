# SRM Group of Institutions — R&D Portal

Institutional Research & Development Dashboard for **SRM Institute of Science and Technology (Ramapuram)** — covering **FLABS**, **E&T**, **Management**, and **SEAD (B.Arch)** — with live **Supabase** data and role-based scholar fellowship claim workflows.

---

## Project Structure

```text
RD-Dashboard/
├── Frontend/                  # Static web app (served by Vercel & server.py)
│   ├── index.html             # Main dashboard shell
│   ├── login.html             # Institution -> Faculty -> Email login gateway
│   ├── app.js                 # Dashboard KPIs, charts, tables, role switcher
│   ├── auth.js                # Supabase email auth & role/scope helpers
│   ├── scope.js / sidebar.js  # Institution & department scope filtering
│   ├── scholar_module.js      # Scholar monthly report & claim workflow
│   ├── scholar_supabase_bridge.js
│   ├── scholar_reports_data.js
│   ├── supabase.js / supabase_client.js
│   └── styles.css / sidebar.css
├── Backend/                   # Master user directory & data-import scripts
│   ├── RD_user_directory.xlsx
│   ├── prepare_all_clean_data.py
│   ├── upload_scholar_status.py
│   └── upload_to_supabase.py
├── supabase/                  # Database schemas & migrations
│   ├── create_tables_only.sql
│   └── migrations/
├── server.py                  # Local development HTTP server (serves Frontend/)
└── vercel.json                # Vercel deployment config (outputDirectory: Frontend)
```

---

## Running Locally

1. Ensure `.env` is configured with your Supabase URL and keys.
2. Start the local server:
   ```powershell
   python server.py 8080
   ```
3. Open **http://localhost:8080/login.html** in your browser.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`Frontend/`)
- **Backend / Database:** Supabase (PostgreSQL, PostgREST, RLS)
- **Hosting:** Vercel (`https://rd-dashboard-navy.vercel.app`)
