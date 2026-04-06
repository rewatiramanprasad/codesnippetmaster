import { jest } from "@jest/globals";

const mockPrisma = {
  snippet: {
    findMany: jest.fn(()=>[{
      id: "1",title:"Test Snippet",code:"console.log('Hello World');",language:"javascript",description:"Test Description"
    }]),
    findUnique: jest.fn(),
    create: jest.fn(() => ({ id: "1",title:"Test Snippet",code:"console.log('Hello World');",language:"javascript",description:"Test Description" })),
    update: jest.fn(() => ({ id: "1",title:"Updated Snippet",code:"console.log(\"Updated Code\");",language:"javascript",description:"Updated Description" })),
    delete: jest.fn(() => ({ id: "1",title:"test",code:"test",language:"test",description:"test" })),
  },
};


export const PrismaClient = jest.fn(() => mockPrisma);
export default mockPrisma;