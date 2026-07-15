import { BacktestResult } from "@/types";

export default function BacktestingCard({ result }: { result: BacktestResult }) {
  const windows = result.windows;

  return (
    <section className="panel">
      <h2>Backtesting Accuracy (Historical Performance)</h2>
      <p className="muted" style={{ marginBottom: 16 }}>
        Evaluating model accuracy against actual historical price movements across multiple time windows.
      </p>
      {windows ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Window</th>
                <th>Total Tested</th>
                <th>Correct</th>
                <th>Wrong</th>
                <th>Accuracy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>30 Days</strong></td>
                <td>{windows.days30.totalPredictions}</td>
                <td className="delta-up">{windows.days30.correctPredictions}</td>
                <td className="delta-down">{windows.days30.wrongPredictions}</td>
                <td><strong>{windows.days30.accuracy}%</strong></td>
              </tr>
              <tr>
                <td><strong>60 Days</strong></td>
                <td>{windows.days60.totalPredictions}</td>
                <td className="delta-up">{windows.days60.correctPredictions}</td>
                <td className="delta-down">{windows.days60.wrongPredictions}</td>
                <td><strong>{windows.days60.accuracy}%</strong></td>
              </tr>
              <tr>
                <td><strong>90 Days</strong></td>
                <td>{windows.days90.totalPredictions}</td>
                <td className="delta-up">{windows.days90.correctPredictions}</td>
                <td className="delta-down">{windows.days90.wrongPredictions}</td>
                <td><strong>{windows.days90.accuracy}%</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-4">
          <div className="metric">
            <span>Total Predictions</span>
            <strong>{result.totalPredictions}</strong>
          </div>
          <div className="metric">
            <span>Correct</span>
            <strong className="delta-up">{result.correctPredictions}</strong>
          </div>
          <div className="metric">
            <span>Wrong</span>
            <strong className="delta-down">{result.wrongPredictions}</strong>
          </div>
          <div className="metric">
            <span>Accuracy</span>
            <strong>{result.accuracy}%</strong>
          </div>
        </div>
      )}
    </section>
  );
}
