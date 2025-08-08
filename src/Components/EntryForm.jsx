import styles from './EntryForm.module.css';
import { useState } from 'react';

export default function EntryForm() {

    const curr = new Date();
    curr.setDate(curr.getDate()-1);
    const currentDate = curr.toISOString().substring(0,10);
    

    const [date, setDate] = useState(currentDate);
    const [title, setTitle] = useState();
    const [notes, setNotes] = useState();


    const handleDateChange = (event) => {
        setDate(event.target.value);
    }

    const handleTitleChange = (event) => {
        setTitle(event.target.value);
    }

    const handleNotesChange = (event) => {
        setNotes(event.target.value);
    }

    const handleSubmit = (event) =>{
        event.preventDefault();
        console.log(event);
        const submitObj = {
            'title': title,
            'date': date,
            'notes': notes
        };
        console.log(submitObj);
    }




    return (
        <>
            <h1 class="text-3xl font-bold underline">Journal App</h1>
            <form className={styles.container}>
                <div className={styles.formControl}>
                    <label htmlFor="date">Date</label>
                    <input type="date" id="date" onChange={handleDateChange} defaultValue={currentDate}></input>
                </div>
                <div className={styles.formControl}>
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" onChange={handleTitleChange} ></input>
                </div>
                <div className={styles.formControl}>
                    <label htmlFor="notes">Notes</label>
                    <textarea id="notes" onChange={handleNotesChange}></textarea>
                </div>
                <button type='submit' className={styles.submitButton} onClick={handleSubmit} >Save</button>

            </form>
            
        </>
    )
}