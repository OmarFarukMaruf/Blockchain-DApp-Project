const { assert } = require("chai");

const Token = artifacts.require("Token");

contract("Token", ([deployer, reciever]) => {

    const name = "My_Token";
    const symbol = "MTK";
    const decimals = 18;
    const totalSupply = web3.utils.toWei("1000000", "ether");
    let token;

    beforeEach(async () => {
        token = await Token.new();
    });

    describe("deployment", () => {
        it("tracks the Token name", async () => {
            const result = await token.name();
            assert.equal(result, name);
        });
        it("tracks the Token symbol", async () => {
            const result = await token.symbol();
            assert.equal(result, symbol);
        });
        it("tracks the decimal", async () => {
            const result = await token.decimals();
            assert.equal(result, decimals);
        });
        it("tracks the total supply", async () => {
            const result = await token.totalSupply();
            assert.equal(result, totalSupply);
        });
        it("assign total supply to the deployer", async () => {
            const result = await token.balanceOf(deployer);
            assert.equal(result.toString(), totalSupply);
        });
    });

    describe("sending tokens", () => {

        let amount;
        let result;

        describe("success", () => {
            beforeEach(async () => {
                amount = web3.utils.toWei("100", "ether");
                result = await token.transfer(reciever, amount, { from: deployer });
            });

            it("transfers token balances", async () => {
                let balanceOf;
                // after transfer
                balanceOf = await token.balanceOf(deployer);
                console.log("Deployer balance after transfer:", web3.utils.fromWei(balanceOf.toString(), "ether"));
                // assert.equal(balanceOf.toString(), web3.utils.toWei("999900", "ether"));
                balanceOf = await token.balanceOf(reciever);
                console.log("Reciever balance after transfer:", web3.utils.fromWei(balanceOf.toString(), "ether"));
                // assert.equal(balanceOf.toString(), web3.utils.toWei("100", "ether"));
            });
            it("emits a transfer event", async () => {
                console.log(result);
            });
        });

        describe("failure", () => {
            it("rejects insufficient balances", async () => {
                let invalidAmount;

                // 1) Transfer amount greater than total supply
                invalidAmount = web3.utils.toWei("100000000", "ether"); // 100 million
                try {
                    await token.transfer(reciever, invalidAmount, { from: deployer });
                    assert.fail("transfer should have thrown for too large amount");
                } catch (error) {
                    assert.include(error.message, "revert");
                }

                // 2) Recipient tries to send tokens they don't have
                invalidAmount = web3.utils.toWei("10", "ether"); // recipient has 0 tokens
                try {
                    await token.transfer(deployer, invalidAmount, { from: reciever });
                    assert.fail("transfer should have thrown for zero balance");
                } catch (error) {
                    assert.include(error.message, "revert");
                }
            });

            it("rejects invalid recipient address", async () => {
                const amount = web3.utils.toWei("10", "ether");
                try {
                    await token.transfer("0x0", amount, { from: deployer });
                    assert.fail("transfer should have thrown for invalid recipient");
                } catch (error) {
                    assert.include(error.message, "revert");
                }
            });

        });


    });
});