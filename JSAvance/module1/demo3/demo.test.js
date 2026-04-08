const multiply = require('./script.js');


describe("Mon premier scenario", () => {
    it('vrai == vrai', function () {
        expect(true).toBe(true);
    })

    it("la multiplication est bonne", () => {
        expect(multiply(2, 3)).toBe(6);

    })

    it("la multiplication n'est pas bonne", () => {
        expect(multiply(2, 3)).not.toBe(10);

    })
})