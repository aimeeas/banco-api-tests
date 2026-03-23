const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config()
const { obterToken } = require('../helpers/autenticacao')
const postTransfencias = require('../fixtures/postTransferencias.json')

describe('Transferências', () => {
    describe('POST /transferencias', () => {
        let token
       
        beforeEach( async () => {
            token = await obterToken('julio.lima', '123456')
        })

        it('Deve ternar sucesso com 201 quando o valor da transferência for igual ou acima de R$ 10,00', async () => {
            const bodyTransfrencias = { ...postTransfencias }

            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransfrencias)

            expect(resposta.status).to.equal(201);

            console.log(resposta.body);
        })

        it ('Deve retornar falha com 422 quando o valor da transferência for abaixo de R$ 10,00', async () => {
            const bodyTransfrencias = { ...postTransfencias }
            bodyTransfrencias.valor = 7 

            const resposta = await request('http://localhost:3000')
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransfrencias)

            expect(resposta.status).to.equal(422);

            console.log(resposta.body);
        })

    })
})