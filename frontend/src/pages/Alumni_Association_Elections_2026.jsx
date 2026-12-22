import { useDocumentTitle } from "../hooks.js";
import "../styles/Alumni_Association_Elections_2026.css";
import { ELECTION_DOCS } from "../data/site.js";

export default function Elections() {
  useDocumentTitle("Alumni Association Elections 2026 | UET Taxila");
  return (
    <main className="elections-page">
      <div className="container">
        <div className="row"><div className="col-xs-12">
          <h2 className="center pagesectionheading">Alumni Association Elections 2026</h2>
          <p className="elections-intro">
            Following are the official documents related to the UET Taxila Alumni Association Elections
            for the 2026–2029 term. Select the relevant document to open or download the PDF.
          </p>
        </div></div>

        <div className="row"><div className="col-xs-12">
          <div className="elections-table-wrapper">
            <div className="table-responsive">
              <table className="table table-striped elections-table">
                <thead>
                  <tr>
                    <th className="serial-column">Sr. No.</th>
                    <th>Document Title</th>
                    <th className="download-column">Download</th>
                  </tr>
                </thead>
                <tbody>
                  {ELECTION_DOCS.map((d, i) => (
                    <tr key={d.file}>
                      <td className="serial-column">{i + 1}</td>
                      <td className="document-title">{d.title}</td>
                      <td className="download-column">
                        <a href={encodeURI(`/images/Alumni/${d.file}`)} target="_blank" rel="noopener noreferrer"
                          className="btn-download" aria-label={`Download ${d.title} PDF`}>
                          <i className="fa fa-download" aria-hidden="true" /> Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="elections-note">
            <i className="fa fa-info-circle" aria-hidden="true" /> <strong>Note:</strong> The documents open in a new browser tab.
          </div>
        </div></div>
      </div>
    </main>
  );
}
