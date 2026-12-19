import React from "react";

function ChargeAccOpening() {
  return (
    <div className="container p-5">
      <div
        className="row text-muted mb-2"
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <h2>Charges for account opening</h2>
      </div>

      <div
        className="row "
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <div class="border rounded-3 overflow-auto ">
          <table class="table table-striped mb-0">
            <thead>
              <tr>
                <th scope="col">Type of account</th>
                <th scope="col">Charges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Individual account</td>
                <td>
                  <span>FREE</span>
                </td>
              </tr>
              <tr>
                <td>Minor account</td>
                <td>
                  <span>FREE</span>
                </td>
              </tr>
              <tr>
                <td>NRI account</td>
                <td>₹ 500</td>
              </tr>
              <tr>
                <td>HUF account</td>
                <td>
                  <span>FREE</span>(online) / ₹ 500 (offline)
                </td>
              </tr>
              <tr>
                <td>Partnership, LLP, and Corporate accounts (offline only)</td>
                <td>₹ 500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ChargeAccOpening;
