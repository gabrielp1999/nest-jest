import { Test, TestingModule } from "@nestjs/testing";
import { UserService } from "../src/user/user.service";

describe("UserService Tests", () => {

    let userService: UserService;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            providers: [UserService]
        }).compile();

        userService = moduleFixture.get<UserService>(UserService);
    })

    it("should be defined", async () => {
        expect(userService).toBeDefined();
    });

    it("should get an user by id", async () => {
        const id: string = "1";
        userService.users.findUnique = jest.fn().mockReturnValueOnce({ id, name: "Biel Dev", age: 25, uf: "MG" })
        const result = await userService.getUser(id);
        expect(result.id).toEqual(id);

    });
})