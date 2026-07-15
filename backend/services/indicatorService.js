function movingAverage(values, period) {
  const recent = values.slice(-period);
  return recent.reduce((sum, value) => sum + value, 0) / recent.length;
}

module.exports = { movingAverage };
