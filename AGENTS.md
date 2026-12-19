<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## SIHADIR conventions

- Role dashboards are data-driven: menus, stat cards and table columns live in `src/lib/roles.ts` and render through `/dashboard/$role` and `/dashboard/$role/$section`. Why: one shell serves all four roles; add a menu by adding config, not a route.
- Backend is Lovable Cloud (not a user-managed Supabase project). `src/lib/backend.ts` holds `BACKEND_CONNECTED`; flip it to true only once auth and data reads are really wired. While false, screens show "data belum tersedia" and forms show a not-active notice; never hard-code sample records. Why: the owner forbids fake data and fake auth claims.
- UI copy is Indonesian; route paths are Indonesian (`/masuk`, `/daftar-sekolah`, `/lupa-password`).
