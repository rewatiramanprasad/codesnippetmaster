// write a unit test for deleteSnippet controller

import app from '../app.js'
import request from 'supertest'

describe('DELETE /api/snippets/:id', () => {
    it('should delete a snippet', async () => {
        //create a new snippet
        const res = await request(app).post('/api/snippets').send({
            title: ' Delete me',
            code: 'console.log("Hello World");',
            language: 'javascript',
            description: 'Test Description'
        });
        //get the id of the created snippet
        const snippetId = res.body.id;

        //delete the snippet
        const deletedRes = await request(app).delete(`/api/snippets/${snippetId}`);
        expect(deletedRes.statusCode).toBe(200);
        expect(deletedRes.body.message).toBe("Snippet deleted successfully");
        
    });
}); 