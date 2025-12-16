import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {matchDetailsData: {}, isLoading: true}

  componentDidMount() {
    this.getRecentMatch()
  }

  getTeamClassName = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    switch (id) {
      case 'RCB':
        return 'rcb'
      case 'KKR':
        return 'kkr'
      case 'KXP':
        return 'kxp'
      case 'CSK':
        return 'csk'
      case 'RR':
        return 'rr'
      case 'SRH':
        return 'srh'
      case 'DC':
        return 'dc'
      case 'MI':
        return 'mi'
      default:
        return ''
    }
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getRecentMatch = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const fenchedData = await response.json()

    const formattedData = {
      teamBannerUrl: fenchedData.team_banner_url,
      latestMatch: this.getFormattedData(fenchedData.latest_match_details),
      recentMatches: fenchedData.recent_matches.map(recentMatch =>
        this.getFormattedData(recentMatch),
      ),
    }

    this.setState({matchDetailsData: formattedData, isLoading: false})
  }

  renderTeamMatches = () => {
    const {matchDetailsData} = this.state
    const {teamBannerUrl, recentMatches, latestMatch} = matchDetailsData

    return (
      <div className="team-matches-container">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        <LatestMatch latestMatchDetails={latestMatch} />
        <ul className="recent-matches-list">
          {recentMatches.map(match => (
            <MatchCard key={match.id} matchData={match} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    const className = `${this.getTeamClassName()}`
    return (
      <div className={`team-matches-route-container ${className}`}>
        {isLoading ? (
          <div data-testid="loader" className="loader-container">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderTeamMatches()
        )}
      </div>
    )
  }
}

export default TeamMatches
