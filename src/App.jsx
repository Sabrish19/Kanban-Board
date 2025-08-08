import React, {useState} from 'react';
import KanbanBoardWrapper from './KanbanBoard';

function App(){
  return(
    <div>
      <h1 style={{textAlign:'center'}}>Kanban Board</h1>
      <KanbanBoardWrapper />
    </div>
  )
}

export default App;