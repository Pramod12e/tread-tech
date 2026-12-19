import React from "react";

function DematAmc() {
  return (
    <div className="container p-5">
      <div
        className="row text-muted mb-2"
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <h2>Demat AMC (Annual Maintenance Charge)</h2>
      </div>

      <div
        className="row text-muted mb-3"
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <span style={{backgroundColor:"#8080FF",width:"170px"}}>Free for first year*</span>
      </div>

      <div
        className="row "
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <div class="border rounded-3 overflow-auto ">
          <table class="table table-striped mb-0">
            <thead>
              <tr>
                <th scope="col">Value of holdings</th>
                <th scope="col">AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td>
                  <span>FREE</span>
                </td>
              </tr>
              <tr>
                <td>₹4 lakh – ₹10 lakh</td>
                <td>
                  <span>₹100 per year + 18% GST, charged quarterly</span>
                </td>
              </tr>
              <tr>
                <td>Above ₹10 lakh</td>
                <td>	₹300 per year + 18% GST, charged quarterly</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="row text-muted mt-5"
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
            <p>For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless of holdings value, charged quarterly.</p>

            <p>To learn more about BSDA, click here. To learn more about AMC, click here.</p>

            <p>*Resident individual accounts only.</p>
      </div>

    </div>
  );
}

export default DematAmc;
