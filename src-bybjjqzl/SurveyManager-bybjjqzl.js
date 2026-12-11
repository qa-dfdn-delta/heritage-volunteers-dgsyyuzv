class SurveyManager {
  constructor() {
    this.participants = [];
  }
  addParticipant(name) {
    this.participants.push(name);
    console.log(`Added ${name} to the survey.`);
  }
}

const survey = new SurveyManager();
survey.addParticipant('Zsuzsanna Kocsis');
