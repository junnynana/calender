import logo from './logo.svg';
import './App.css';

export default function App() {
  return (
    <div className="app-wrap">
      <div className="app">
        <header className="app-header">
          <LogoArea></LogoArea>
        </header>
        <div className="app-container">
          <DownButton></DownButton>
          <CalenderHeader></CalenderHeader>
          <CalenderContents></CalenderContents>
          <CalenderList></CalenderList>
        </div>
        <div className="app-fnb">
          <Fnb></Fnb>
        </div>
      </div>
    </div>
  );
}

function LogoArea() {
  return (
    <div className="logo-wrap">
      <div className="logo-area">
        <div className="brand-name__area">
          <div className="brand-name">
            <div className="default-icon__area">
              <i className="default-icon"></i>
            </div>
            <div className="default-brand__name__area">
              <div className="default-brand__name">
                COMPANY
              </div>
            </div>
            <div className="user-profile__wrap">
              <div className="user-profile__area">
                <i className="user-profile"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DownButton() {
  return (
    <div className="downButton-wrap">
      <div className="downButton-area">
        <div className="downButton">
          <button type="button" className="downButton-st" >
            v
          </button>
        </div>
      </div>
    </div>
  )
}

function CalenderHeader() {
  return (
        <div className="calender-header__area">
          <div className="calender-date__area">
            <div className="calender-date">
              2025 AUG
            </div>
          </div>
          <div className="calender-tab__area">
            <span className="calender-tab__active">
              Calender
            </span>
            <span className="calender-tab">
              List
            </span>
          </div>
        </div>
  )
}

function CalenderContents() {
  return (
    <div className="calenderCon-wrap">
      <div className="calenderCon-area">
        <div className="calenderCon">
          <table className="calenderCon-st">
            <th className="calenderCon-days">MON</th>
            <th className="calenderCon-days">TUE</th>
            <th className="calenderCon-days">WED</th>
            <th className="calenderCon-days">THU</th>
            <th className="calenderCon-days">FRI</th>
            <th className="calenderCon-days">SAT</th>
            <th className="calenderCon-days">SUN</th>
            <tr className="calenderCon-firstLine">
              <td className="days"></td>
              <td className="days"></td>
              <td className="days"></td>
              <td className="days"></td>
              <td className="days">01</td>
              <td className="days">02</td>
              <td className="days">03</td>
            </tr>
            <tr className="calenderCon-secondLine">
              <td className="days">04</td>
              <td className="days">05</td>
              <td className="days">06</td>
              <td className="days__end">07</td>
              <td className="days">08</td>
              <td className="days">09</td>
              <td className="days">10</td>
            </tr>
            <tr className="calenderCon-thirdLine">
              <td className="days">11</td>
              <td className="days">12</td>
              <td className="days">13</td>
              <td className="days__end">14</td>
              <td className="days">15</td>
              <td className="days">16</td>
              <td className="days">17</td>
            </tr>
            <tr className="calenderCon-fourthLine">
              <td className="days">18</td>
              <td className="days">19</td>
              <td className="days">20</td>
              <td className="days__end">21</td>
              <td className="days">22</td>
              <td className="days">23</td>
              <td className="days">24</td>
            </tr>
            <tr className="calenderCon-fifttLine">
              <td className="days">25</td>
              <td className="days">26</td>
              <td className="days">27</td>
              <td className="days__end">28</td>
              <td className="days">29</td>
              <td className="days">30</td>
              <td className="days">31</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  )
}

function CalenderList() {
  return (
    <div className="calenderList-wrap">
      <div className="calenderList-area">
        <div className="calenderList-line">
          <div className="calenderList-dot"></div>
        </div>
        <div className="card-wrap">
          <ul className="card-list">
            <li className="card-comp">
              <p className="working-days__txt">- Working days <span className="working-days__info">TUE, WED</span></p>
              <p className="start-time__txt">- Work start time <span className="start-info">06:00AM</span></p>
              <p className="end-time__txt">- Work end time <span className="end-info">01:00PM</span></p>
              <div className="card-profile__wrap">
                <div className="card-profile__area">
                  <i className="card-profile"></i>
                </div>
              </div>
            </li>
            <li className="card-comp__dis">
              <p className="today-schedule">Today's Schdule</p>
              <i className="menu-icon"></i>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function Fnb() {
  return (
    <div className="fnb-wrap">
      <div className="fnb-area">
        <ul className="fnb-menu__list">
          <li className="fnb-comp">
            <button className="fnb-button">
              <i className="fnb-comp__icon__home"></i>
            </button>
          </li>
          <li className="fnb-comp">
            <button className="fnb-button">
              <i className="fnb-comp__icon__calender"></i>
            </button>
          </li>
          <li className="fnb-comp">
            <button className="fnb-button">
              <i className="fnb-comp__icon__plus"></i>
            </button>
          </li>
          <li className="fnb-comp">
            <button className="fnb-button">
              <i className="fnb-comp__icon__graph"></i>
            </button>
          </li>
          <li className="fnb-comp">
            <button className="fnb-button">
              <i className="fnb-comp__icon__mytab"></i>
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}