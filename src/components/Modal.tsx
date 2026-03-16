import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { v4 } from "uuid";
import { TodoContext, setting } from "../context/todoContext";
import { useTranslation } from "react-i18next";
import { ITodo } from "../types";
import { FC } from "react";
interface IModalProps{
  isEdit: boolean;
  editNote: ITodo | null;
}


const Modal:FC<IModalProps>= ({ isEdit, editNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { addOrChangeNoteHandler, closeModal } = useContext(TodoContext);
  const { t } = useTranslation();
  const add = () => {
    if (title.length > 2 && content.length > 2) {
      const item = {
        id: editNote?.id ?? v4(),
        title: title,
        desc: content,
        date: new Date().toLocaleDateString(),
      };
      if (editNote && isEdit) {
        item.changed = true;
      }
      addOrChangeNoteHandler(item);
      setTitle("");
      setContent("");
      closeModal();

      if (editNote) {
        toast.info(t("noteWasEdit"), setting);
      } else {
        toast.success(t("noteWasAdded"), setting);
      }
    } else {
      toast.error(t("error"), setting);
    }
  };

  return (
    <div className="modal" onClick={() => closeModal()}>
      <div className="modal__block" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__block-title">
          {!isEdit ? t("addNote") : t("changeNote")}
        </h2>
        <div className="modal__block-fields">
          <label>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <span>Title</span>
          </label>
          <label>
            <input
              type="text"
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <span>Content</span>
          </label>
        </div>
        <div className="modal__block-btns">
          <button
            className="modal__block-btns-btn red"
            onClick={() => closeModal()}
          >
            {t("cansel")}
          </button>
          <button
            className="modal__block-btns-btn purple"
            onClick={() => add()}
          >
            {!isEdit ? t("add") : t("change")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
