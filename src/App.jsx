import React, { useState } from 'react';
import Header from './components/Header';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';
import './App.css';

function App() {
    const [students, setStudents] = useState([
    { id: 1, name: 'Harry', score: 85 },
    { id: 2, name: 'John', score: 35 },
    { id: 3, name: 'Dan', score: 90 },
    { id: 4, name: 'Paul', score: 72 },
    { id: 5, name: 'Harsh', score: 45 },
    { id: 6, name: 'Ayush ', score: 28 },
    { id: 7, name: 'Adi', score: 95 }
    ]);

    const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
    };

    const handleUpdateScore = (id, newScore) => {
    setStudents(students.map(student => 
        student.id === id ? { ...student, score: newScore } : student
    ));
    };

    return (
    <div className="app">
        <Header />
        <main className="main-content">
        <AddStudentForm onAddStudent={handleAddStudent} />
        <StudentTable 
            students={students} 
            onUpdateScore={handleUpdateScore} 
        />
        </main>
    </div>
    );
}

export default App;