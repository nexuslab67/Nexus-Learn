const rawState = {
    user: null,
    subjects: [],
    currentPage: "dashboard"
}

const listeners = [];

export const subscribe = (listener) => {
    listeners.push(listener);
}

export const state = new Proxy(rawState, {
    set(target,property, value) {
        target[property] = value;

        listeners.forEach(listener => listener(target));
        return true;
    }
})