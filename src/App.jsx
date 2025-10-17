import { Provider } from 'react-redux';
import './App.css'
import Todo from './Components/Todo';
import store from './Redux/store';

function App() {
  return (
    <Provider store={store}>
      <Todo/>
      
    </Provider>
  )
}

export default App;
