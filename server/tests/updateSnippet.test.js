// write a unit test for updateSnippet controller

import app from '../app.js'
import request from 'supertest'

describe('PUT /api/snippets/:id', () => {
    it('should update a snippet', async () => {
        //create a new snippet
        const res = await request(app).post('/api/snippets').send({
            title: 'Test Snippet',
            code: 'console.log("Hello World");',
            language: 'javascript',
            description: 'Test Description'
        });
        //get created snippet id
        const snippetId = res.body.id;

        //update the snippet
        const updatedRes = await request(app).put(`/api/snippets/${snippetId}`).send({
            title: 'Updated Snippet',
            code: 'console.log("Updated Code");',
            language: 'javascript',
            description: 'Updated Description'
        });
        expect(updatedRes.statusCode).toBe(200);
        expect(updatedRes.body).toHaveProperty('id');
        expect(updatedRes.body).toHaveProperty('title', 'Updated Snippet');
        expect(updatedRes.body).toHaveProperty('code', 'console.log("Updated Code");');
        expect(updatedRes.body).toHaveProperty('language', 'javascript');
        expect(updatedRes.body).toHaveProperty('description', 'Updated Description');
    });
});