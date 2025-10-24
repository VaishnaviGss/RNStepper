import { createStore } from "redux";
import { personReducer } from "./personalInformationReducer";
const store = createStore(personReducer);
export default store;
