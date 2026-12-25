export class UserError extends Error {
    constructor(message: string, element?: HTMLElement) {
        super(message);
        this.name = `AutoOptions Error`;

        if (element) console.log(element);
    }
}