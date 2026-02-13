// import logo from './logo.svg';
import './App.css';
import React from 'react';
import Header from './Header';
import Hello from './Hello';
import Lenght from './Lenght';
import Range from './Range';
import Form from './Form';
import Posts from './posts/Posts';

class App extends React.Component {

  state = {
    posts:
      [
        { id: '1', title: 'C++ proc', content: 'Процедурное программирование на языке С++.' },
        { id: '2', title: 'C++ OOP', content: 'Объектно-ориентированное программирование на языке С++.' },
        { id: '3', title: 'Windows Desktop Development', content: 'Разработка настольных приложений для ОС Windows.' }
      ]
  }

  removePost = (id) => {
    //alert(id);
    //posts = posts.filter(post => post.id !== id)
    this.setState({posts: this.state.posts.filter(post => post.id != id)})
  }

  render() {

    return (
      <div className="App">
        {/* <Header />
      <Hello />
      <Lenght />
      <Range />
      <Form /> */}
        <Posts posts={this.state.posts} removePost={this.removePost} />
      </div>
    );
  }
}
export default App;
