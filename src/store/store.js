import { createStore } from "redux";

const initialState = {
    lang: "en"
};

const appReducer = (state = initialState, action) => {
    switch (action.type) {
        case "lang":
            return { ...state, lang: action.payload }
        default:
            return state
    }
}

const loadState = () => {
    try {
        const serializedState = localStorage.getItem("my-gaming-app");
        if (!serializedState) return undefined;
        else return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem("my-gaming-app", serializedState);
    } catch (err) {
        console.log(err);
    }
};

const store = createStore(
    appReducer,
    loadState(),
    window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__({ trace: true })
)

store.subscribe(() => {
    saveState(store.getState());
});

export default store;