(function () {
  "use strict";
  window.AP_QUESTION_BANKS = window.AP_QUESTION_BANKS || {};
  window.AP_QUESTION_BANKS["ap-statistics"] = [
    {
      id: "stat-01",
      unit: 1,
      difficulty: "Easy",
      question: "A data set of home prices in a neighborhood is strongly skewed to the right. Which pair of summary statistics best describes the center and spread of this distribution?",
      choices: ["Median and interquartile range", "Mean and standard deviation", "Mean and interquartile range", "Median and standard deviation"],
      answer: 0,
      explanation: "Because the data are strongly skewed to the right, unusually high home prices can pull the mean upward and inflate the standard deviation. The median and interquartile range are resistant to outliers and better summarize center and spread for a skewed distribution."
    },
    {
      id: "stat-02",
      unit: 1,
      difficulty: "Easy",
      question: "Scores on a test are approximately normally distributed with mean 72 and standard deviation 8. Using the empirical rule, what percent of scores are greater than 88?",
      choices: ["16%", "5%", "2.5%", "95%"],
      answer: 2,
      explanation: "A score of 88 is z = (88 - 72) / 8 = 2, so it is two standard deviations above the mean. By the empirical rule, about 95% of scores lie within two standard deviations, leaving 5% outside; half of that, or 2.5%, lies above 88. The 16% choice corresponds to one standard deviation above the mean, not two."
    },
    {
      id: "stat-03",
      unit: 1,
      difficulty: "Medium",
      question: "The five-number summary for a data set is Min = 12, Q1 = 20, Median = 27, Q3 = 35, Max = 61. Which values, if any, are outliers by the 1.5 × IQR rule?",
      choices: ["No values are outliers", "Both 12 and 61 are outliers", "Only 12 is an outlier", "Only 61 is an outlier"],
      answer: 3,
      explanation: "The IQR is 35 - 20 = 15, so 1.5 × IQR = 22.5. The upper fence is 35 + 22.5 = 57.5, so 61 is an outlier; the lower fence is 20 - 22.5 = -2.5, so 12 is not an outlier. Choosing both endpoints would ignore that the lower fence is below the minimum."
    },
    {
      id: "stat-04",
      unit: 2,
      difficulty: "Easy",
      question: "A scatterplot of study time (minutes) and quiz score (points) shows a correlation of r = -0.82. Which statement is correct?",
      choices: ["Students who study more tend to earn higher quiz scores.", "Students who study more tend to earn lower quiz scores.", "Studying more causes quiz scores to decrease.", "About 82% of the variation in quiz scores is explained by study time."],
      answer: 1,
      explanation: "A correlation of r = -0.82 indicates a strong negative linear association, so higher study time tends to go with lower quiz scores. Correlation does not establish causation, so the causal claim is not justified. The value r² ≈ 0.67 means about 67%, not 82%, of the variation is explained by the linear relationship."
    },
    {
      id: "stat-05",
      unit: 2,
      difficulty: "Medium",
      question: "A least-squares regression line predicts final exam score from weekly TV time: ŷ = 92 - 1.8x, where x is hours of TV per week and ŷ is the predicted final exam score. Which interpretation of the slope is correct?",
      choices: ["For each additional hour of TV per week, final exam score is predicted to increase by 1.8 points.", "For each additional point on the final exam, TV time is predicted to decrease by 1.8 hours per week.", "For each additional hour of TV per week, final exam score is predicted to decrease by 1.8 points.", "A student who watches no TV is predicted to score 1.8 on the final exam."],
      answer: 2,
      explanation: "The slope is the predicted change in the response variable for each one-unit increase in the explanatory variable. Here, each additional hour of TV per week is associated with a predicted decrease of 1.8 points in final exam score. The intercept 92 is the predicted score for a student who watches no TV, not the slope."
    },
    {
      id: "stat-06",
      unit: 2,
      difficulty: "Medium",
      question: "A school wants to estimate the proportion of its 2,000 students who eat breakfast on school days. From an alphabetical list of all students, a researcher selects every 20th student after choosing one of the first 20 at random. Which describes the sampling method and whether it produces a random sample?",
      choices: ["A systematic random sample; each student has an equal chance of being selected, so it is a random sample.", "A stratified random sample; each grade is represented in proportion, so it is a random sample.", "A cluster sample; whole classrooms are selected, so it is a random sample.", "A convenience sample; students who arrive early are selected, so it is not a random sample."],
      answer: 0,
      explanation: "Choosing a random starting point among the first 20 students and then taking every 20th student is a systematic random sample. Because the starting point is random, each student has the same chance of being selected. Stratified and cluster samples require grouping students first, and this plan does not select students by convenience."
    },
    {
      id: "stat-07",
      unit: 3,
      difficulty: "Easy",
      question: "In a survey of 200 students, 120 play a sport, 90 play an instrument, and 50 do both. If a student plays a sport, what is the probability that the student also plays an instrument?",
      choices: ["1/4", "5/9", "3/5", "5/12"],
      answer: 3,
      explanation: "Conditioning on playing a sport reduces the sample space to the 120 sport players. Of those 120 students, 50 also play an instrument, so the probability is 50/120 = 5/12. The value 5/9 would instead be P(plays a sport | plays an instrument), and 1/4 is the probability of playing both among all 200 students."
    },
    {
      id: "stat-08",
      unit: 3,
      difficulty: "Medium",
      question: "A raffle sells 100 tickets for $5 each. One ticket wins $200 and one ticket wins $50. If you buy one ticket, what is your expected net gain?",
      choices: ["-$2.00", "-$2.50", "$2.50", "-$5.00"],
      answer: 1,
      explanation: "The expected winnings are (1/100)($200) + (1/100)($50) + (98/100)($0) = $2.50. Subtracting the $5 ticket cost gives an expected net gain of $2.50 - $5.00 = -$2.50. The choice $2.50 is the expected winnings before paying for the ticket."
    },
    {
      id: "stat-09",
      unit: 3,
      difficulty: "Medium",
      question: "A basketball player makes each free throw with probability 0.8, independent of other attempts. What is the probability she makes exactly 3 of her next 4 free throws?",
      choices: ["0.1536", "0.4096", "0.5120", "0.8192"],
      answer: 1,
      explanation: "This is a binomial setting with n = 4, p = 0.8, and x = 3, so P(X = 3) = C(4, 3)(0.8)^3(0.2)^1 = 4(0.512)(0.2) = 0.4096. The value 0.512 is just 0.8^3 and does not account for which attempt is missed or the 0.2 miss probability. The value 0.8192 is P(X ≥ 3), which also includes making all four free throws."
    },
    {
      id: "stat-10",
      unit: 4,
      difficulty: "Hard",
      question: "A researcher tests H0: p = 0.5 versus Ha: p ≠ 0.5 and obtains a p-value of 0.03. Which interpretation is correct?",
      choices: ["There is a 3% chance that the null hypothesis is true.", "There is a 3% chance that the sample proportion equals 0.5.", "Assuming the true proportion is 0.5, there is a 3% chance of getting a sample proportion as far or farther from 0.5 as the one observed.", "There is a 3% chance of rejecting the null hypothesis."],
      answer: 2,
      explanation: "A p-value is the probability, assuming the null hypothesis is true, of getting a sample result at least as extreme as the observed result in the direction of the alternative. Here that means a sample proportion at least as far from 0.5 as the one observed. It is not the probability that the null hypothesis is true or the probability that the test rejects H0."
    },
    {
      id: "stat-11",
      unit: 4,
      difficulty: "Hard",
      question: "A 95% confidence interval for the mean time students spend on homework each night is (42, 58) minutes. Which statement is the best interpretation?",
      choices: ["95% of all students spend between 42 and 58 minutes on homework each night.", "There is a 95% probability that the population mean is between 42 and 58 minutes.", "In repeated samples, 95% of sample means will fall between 42 and 58 minutes.", "We are 95% confident that the population mean time is between 42 and 58 minutes because this method captures the true mean in 95% of samples."],
      answer: 3,
      explanation: "A 95% confidence interval comes from a method that captures the true population mean in 95% of all possible samples. Once the interval is calculated, the population mean is fixed, so it is not correct to say there is a 95% probability that it lies between 42 and 58 minutes. The interval describes the mean time for all students, not individual times or individual sample means."
    },
    {
      id: "stat-12",
      unit: 4,
      difficulty: "Hard",
      question: "A study randomly assigns 40 volunteers to take a new supplement or a placebo for four weeks. The supplement group's mean improvement is 6.2 points, and the placebo group's mean improvement is 1.4 points. A two-sample t-test for a difference in means gives a p-value of 0.02. Which conclusion is best supported?",
      choices: ["The supplement caused a greater mean improvement than the placebo for the volunteers in this study, because the volunteers were randomly assigned to treatments.", "The supplement caused a greater mean improvement than the placebo for all adults, because the p-value is less than 0.05.", "The supplement is associated with greater improvement, but no cause-and-effect conclusion is possible because the volunteers were not randomly sampled from all adults.", "There is a 2% probability that the supplement has no effect on the volunteers, because the p-value is 0.02."],
      answer: 0,
      explanation: "Random assignment to the supplement and placebo groups supports a cause-and-effect conclusion for the volunteers in this study. The p-value of 0.02 is evidence against equal population means, but it is not the probability that the supplement has no effect. Because the volunteers were not randomly selected from all adults, the results should not be generalized to all adults; lack of random sampling limits generalization, not the causal conclusion for these volunteers."
    }
  ];
})();
