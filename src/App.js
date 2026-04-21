import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    CA1: "",
    CA2: "",
    attendance: "",
    midterm: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🟢 VALIDATION FUNCTION
  const isFormValid = () => {
    return (
      form.CA1 !== "" &&
      form.CA2 !== "" &&
      form.attendance !== "" &&
      form.midterm !== ""
    );
  };

  const predict = async () => {
    if (!isFormValid()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const res = await axios.post(
        "https://student-api-mcm7.onrender.com/predict",
        {
          CA1: Number(form.CA1),
          CA2: Number(form.CA2),
          attendance: Number(form.attendance),
          midterm: Number(form.midterm)
        }
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error connecting to API");
    } finally {
      setLoading(false);
    }
  };

  // 🟢 SMART FEEDBACK FUNCTION
  const getAdvice = () => {
    if (!result) return "";

    if (result.prediction === "Fail") {
      return "⚠️ Improve attendance and continuous assessments to boost performance.";
    } else {
      return "✅ Keep up the good work! Maintain consistency.";
    }
  };

  return (
    <div style={styles.container}>
      <h2>🎓 Student Performance Predictor</h2>

      <div style={styles.form}>
        <label>CA1 Score</label>
        <input
          name="CA1"
          placeholder="e.g. 10"
          type="number"
          onChange={handleChange}
        />

        <label>CA2 Score</label>
        <input
          name="CA2"
          placeholder="e.g. 12"
          type="number"
          onChange={handleChange}
        />

        <label>Attendance (%)</label>
        <input
          name="attendance"
          placeholder="0 - 100"
          type="number"
          min="0"
          max="100"
          onChange={handleChange}
        />

        <label>Midterm Score</label>
        <input
          name="midterm"
          placeholder="e.g. 40"
          type="number"
          onChange={handleChange}
        />
      </div>

      <button style={styles.button} onClick={predict}>
        {loading ? "Predicting..." : "Predict"}
      </button>

      {result && (
        <div style={styles.result}>
          <h3>
            Prediction:{" "}
            <span
              style={{
                color:
                  result.prediction === "Pass" ? "green" : "red"
              }}
            >
              {result.prediction}
            </span>
          </h3>

          <p>
            <strong>Top Factors:</strong>{" "}
            {result.top_factors.join(", ")}
          </p>

          <p style={{ marginTop: "10px" }}>
            {getAdvice()}
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px"
  },
  button: {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px"
  },
  result: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px"
  }
};

export default App;