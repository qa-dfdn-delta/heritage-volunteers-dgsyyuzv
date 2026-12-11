class SurveyManager {
  constructor() {
    this.participants = [];
  }
  addParticipant(name) {
    this.participants.push(name);
    console.log(`Welcome aboard, ${name}!`);
  }
}

const survey = new SurveyManager();
survey.addParticipant('Zsuzsanna Kocsis');
 lggmtkdy