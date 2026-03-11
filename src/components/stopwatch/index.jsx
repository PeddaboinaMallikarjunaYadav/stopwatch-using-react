import {Component} from 'react'

import './index.css'
class Stopwatch extends Component {
  state = {timer: 0, isRunning: false}

  clockUrl = 'https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png'

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  onClickStart = () => {
    this.setState({isRunning: true})
    this.intervalId = setInterval(
      () =>
        this.setState(prevState => ({
          timer: prevState.timer + 1,
        })),
      1000,
    )
  }

  onClickStop = () => {
    clearInterval(this.intervalId)
    this.setState({isRunning: false})
  }

  onClickRestart = () => {
    clearInterval(this.intervalId)
    this.setState({timer: 0, isRunning: false})
  }

  render() {
    const {timer, isRunning} = this.state

    const minutes = Math.floor(timer / 60)
    const seconds = timer % 60

    const formatedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formatedSeconds = seconds < 10 ? `0${seconds}` : seconds

    return (
      <div className="app-container">
        <h1 className="heading">Stopwatch</h1>
        <div className="stopwatch-container">
          <div className="timer-container">
            <img className="clock-img" src={this.clockUrl} alt="stopwatch" />
            <h3 className="clock-heading">Timer</h3>
          </div>
          <h1 className="timer-display">
            {' '}
            {formatedMinutes} : {formatedSeconds}
          </h1>
          <div className="timer">
            <button
              type="button"
              className="start-btn btn"
              onClick={this.onClickStart}
              disabled={isRunning}
            >
              Start
            </button>
            <button
              type="button"
              className="reset-btn btn"
              onClick={this.onClickRestart}
            >
              Reset
            </button>
            <button
              type="button"
              className="stop-btn btn"
              onClick={this.onClickStop}
            >
              Stop
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
