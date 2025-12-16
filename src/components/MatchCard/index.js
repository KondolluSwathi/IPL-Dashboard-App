import {Component} from 'react'

import './index.css'

class MatchCard extends Component {
  getMatchStatusClassName = matchStatus => {
    if (matchStatus === 'won') {
      return 'match-won'
    }
    return 'match-lost'
  }

  render() {
    const {matchData} = this.props
    const {matchStatus, competingTeam, competingTeamLogo, result} = matchData
    const matchStatusClassName = this.getMatchStatusClassName(matchStatus)

    return (
      <li className="match-card">
        <img
          src={competingTeamLogo}
          alt={`competing team ${competingTeam}`}
          className="competing-team-logo "
        />
        <p className="competing-team-name">{competingTeam}</p>
        <p className="result">{result}</p>
        <p className={`match-status ${matchStatusClassName}`}>{matchStatus}</p>
      </li>
    )
  }
}

export default MatchCard
