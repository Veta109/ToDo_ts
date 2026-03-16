import { ToastTransition } from "react-toastify";

export interface ITodo {
    id: string | number;
    title: string;
    desc: string;
    date: string;
    changed?: boolean;
}

export interface ITodoContext {
    addOrChangeNoteHandler: (note: ITodo) => void;
    closeModal: () => void;
    changeHandler: (note: ITodo) => void;
    delNote: (id: string | number) => void;
    search: string;
    setSearch: (value: string) => void;
}

export interface ISetting {
    position?: string;
    autoClose?: number;
    hideProgressBar?: boolean;
    closeOnClick?: boolean;
    pauseOnHover?: boolean;
    draggable?: boolean
    progress?: undefined| number;
    theme?: string;
    transition?: ToastTransition;
}
