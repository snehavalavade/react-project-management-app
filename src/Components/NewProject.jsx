import Input from "./Input";
import Button from "./Button";
import { useRef } from "react";
import Modal from "./Modal";

export default function NewProject({ onAdd, onCancel }) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();
    const modal = useRef();

    function handleSave() {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDueDate = dueDate.current.value;

        if (
            enteredTitle.trim() === "" ||
            enteredDescription.trim() === "" ||
            enteredDueDate.trim() === ""
        ) {
            modal.current.open();
            return;
        }

        onAdd({
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate,
        });
    }
    return (
        <>
            <Modal ref={modal} buttonCaption="Okay">
                <h2 className="text-xl font-bold text-stone-700 my-4 ">
                    Invalid Input
                </h2>
                <p className="text-stone-600 mb-4 ">
                    Oops... looks like you forgot to enter a value.
                </p>
                <p className="text-stone-600 mb-4 ">
                    Please make sure you provide a value for every input field.
                </p>
            </Modal>
            <div className="w-[35rem] mt-16 ">
                <menu className="flex items-center justify-end gap-4 my-4">
                    <li>
                        <button
                            className="text-stone-800 hover:text-stone-950"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    </li>
                    <li>
                        <Button onClick={handleSave}> Save</Button>
                    </li>
                </menu>
                <div>
                    <Input ref={title} type="text" label="Title" />
                    <Input ref={description} label="Description" textArea />
                    <Input ref={dueDate} type="date" label="Due Date" />
                </div>
            </div>
        </>
    );
}
