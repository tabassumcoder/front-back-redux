import React, { useState } from 'react'
import { RiDeleteBin7Fill } from "react-icons/ri";
import { MdOutlineNoteAlt } from "react-icons/md";
import DeleteModal from './DeleteModal';
import { Link } from 'react-router-dom';

const Card = ({ title, id }) => {
    const [delModal, setDelModal] = useState(false)
    const [delTodo, setDelTodo] = useState(null)

    return (
        <div className='flex justify-center'>
            <div className='flex gap-3 w-[20%] bg-blue-200 mb-2 p-2'>
                <div className='w-[80%]'>{title}</div>
                <div className='flex gap-2 w-[18%]'>
                    <Link to={`/update/${id}`}>
                        <button><MdOutlineNoteAlt /></button>
                    </Link>


                    <button onClick={() => { setDelModal(true); setDelTodo(id) }}><RiDeleteBin7Fill /></button>

                </div>
            </div>

            {delModal && <DeleteModal todoId={delTodo} setDelModal={setDelModal} delModal={delModal} />}
        </div>
    )
}

export default Card