const API_URL = "https://backend-server-driver-churn-huanekg3eycmgbf9.centralus-01.azurewebsites.net/predict";

document.getElementById("predictForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const input = {
    "Total_Months_Reported": Number(document.getElementById("months").value),
    "Age": Number(document.getElementById("age").value),
    "City_Freq": 0.03107937841243175,
    "Income": Number(document.getElementById("income").value),
    "Grade": 1,
    "Quarterly Rating": 2,
    "Total Business Value": 1715580,
    "Income_Trend_Flag": 0,
    "Grade_Trend_Flag": 0,
    "Rating_Trend_Flag": 0,
    "Gender_0.0": true,
    "Gender_0.2": false,
    "Gender_0.6": false,
    "Gender_1.0": false,
    "Education_Level_0": false,
    "Education_Level_1": false,
    "Education_Level_2": true,
    "Joining Designation_1": true,
    "Joining Designation_2": false,
    "Joining Designation_3": false,
    "Joining Designation_4": false,
    "Joining Designation_5": false
  };

  document.getElementById("result").innerText = "Predicting...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input)
    });

    const data = await response.json();
    document.getElementById("result").innerText = `Prediction: ${JSON.stringify(data)}`;
  } catch (error) {
    document.getElementById("result").innerText = "Error: " + error.message;
  }
});
