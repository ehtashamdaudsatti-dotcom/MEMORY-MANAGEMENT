import React from "react";

function ResultTable({ data }) {

  if (data.length === 0) return null;

  return (

    <table>

      <thead>

        <tr>

          <th>Process</th>

          <th>Size</th>

          <th>Allocated</th>

          <th>Partition</th>

          <th>Fragmentation</th>

          <th>Remaining</th>

        </tr>

      </thead>

      <tbody>

        {data.map((item, index) => (

          <tr key={index}>

            <td>{item.process}</td>

            <td>{item.size}</td>

            <td>{item.allocated ? "Yes" : "No"}</td>

            <td>{item.partition || "-"}</td>

            <td>{item.internalFragmentation ?? "-"}</td>

            <td>{item.remainingMemory ?? "-"}</td>

          </tr>

        ))}

      </tbody>

    </table>

  );

}

export default ResultTable;