// An illustrative diagram of the CropShield AI workflow. It is not a product screenshot.
export function HeroPipeline() {
  return (
    <figure className="pipeline" aria-label="Illustrative diagram of an AI crop-screening workflow">
      <div className="pipeline-frame">
        <div className="frame-grid" aria-hidden="true" />
        <svg className="leaf" viewBox="0 0 200 160" aria-hidden="true">
          <path
            d="M20 120 C40 40, 120 10, 185 30 C180 100, 110 150, 20 120 Z"
            fill="#1f3a34"
            stroke="#6fd3c2"
            strokeWidth="1.5"
            opacity="0.9"
          />
          <path d="M28 116 C70 84, 118 58, 176 38" fill="none" stroke="#6fd3c2" strokeWidth="1" opacity="0.6" />
          <circle cx="112" cy="78" r="5" fill="#e9b26d" opacity="0.8" />
          <circle cx="78" cy="98" r="3.5" fill="#e9b26d" opacity="0.6" />
        </svg>
        <div className="detect-box" aria-hidden="true">
          <span className="detect-label">leaf spot</span>
        </div>
        <div className="scan-line" aria-hidden="true" />
      </div>

      <ol className="pipeline-steps">
        <li>
          <span className="step-index">01</span>
          <div>
            <strong>Capture</strong>
            <span>Leaf image from the field</span>
          </div>
        </li>
        <li>
          <span className="step-index">02</span>
          <div>
            <strong>Detect</strong>
            <span>Leaf spot, chlorosis and fungus classes</span>
          </div>
        </li>
        <li>
          <span className="step-index">03</span>
          <div>
            <strong>Assess</strong>
            <span>Environmental risk combined with visual screening</span>
          </div>
        </li>
        <li>
          <span className="step-index">04</span>
          <div>
            <strong>Prioritise</strong>
            <span>Order of farm-block inspections and follow-up</span>
          </div>
        </li>
      </ol>
      <figcaption className="pipeline-caption">Illustrative workflow based on CropShield AI.</figcaption>
    </figure>
  );
}
