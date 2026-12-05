import { SAMPLE_ROWS } from "../content/sampleRows";
import { MovieRow } from "./MovieRow";
import { TableHead } from "./TableHead";

export function StaticPreview({ onEdit, onOpen }) {
  return (
    <section className="preview">
      <p className="eyebrow">Static page</p>
      <h2>Sample shows</h2>
      <p className="quiet">
        These three rows are written into the page, with posters and descriptions. The live table replaces them after the API loads.
      </p>
      <div className="table-wrap">
        <table>
          <TableHead />
          <tbody>
            <MovieRow movie={SAMPLE_ROWS[0]} onEdit={onEdit} onOpen={onOpen} />
            <MovieRow movie={SAMPLE_ROWS[1]} onEdit={onEdit} onOpen={onOpen} />
            <MovieRow movie={SAMPLE_ROWS[2]} onEdit={onEdit} onOpen={onOpen} />
          </tbody>
        </table>
      </div>
    </section>
  );
}
