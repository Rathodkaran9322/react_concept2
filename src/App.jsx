import AxiosCrud from './components/AxiosCrud';
import AxiosExample from './components/AxiosExample';
import AxiosPost from './components/AxiosPost';
import Dashboard from './components/Dashboard';
import DashboardProps from './components/DashboardProps';
import SessionDemo from './components/SessionDemo';
import SessionLoginLogout from './components/SessionLoginLogout';
import TodoLocalStorage from './components/TodoLocalStorage';
import UseMemoExample from './components/UseMemoExample';
import { UserContext} from './context/UserContext';

function App() {
  const username = "Karan";

  return (
    <>
      <h1>Welcome to js</h1>
     {/*<AxiosExample /> */}
     {/*<AxiosPost />*/}
     {/*<AxiosCrud />*/}
     {/*<TodoLocalStorage />*/}
     {/*<SessionDemo />*/}
     {/*<SessionLoginLogout />*/}
     {/*<UserContext.Provider value={username}>
      <div>
        <h1>React useContext Example</h1>
        <Dashboard />
      </div>
      </UserContext.Provider>*/}
      {/*<DashboardProps username ={username}/>*/}
      <UseMemoExample />

    </>
  );
}

export default App;