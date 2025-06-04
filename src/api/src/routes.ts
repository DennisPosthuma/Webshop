import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";
import { PutinCartController } from "./controllers/PutinCartController";
import { DeletefromCartController } from "./controllers/DeleteFromCartController";
import { LoadCartController } from "./controllers/LoadCartController";
import { GameController } from "./controllers/GameController";
import { ImportController } from "./controllers/ImportController";
import { RegisterController } from "./controllers/RegisterController";
import { LoginController } from "./controllers/LoginController";
import { RelatedGamesController } from "./controllers/RelatedGamesController";
import { RegisterService } from "./services/RegisterService";
import { PayOrderController } from "./controllers/PayOrderController";
import { UserController } from "./controllers/admin/UserController";

// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
});

// Forward endpoints to other routers
const welcomeController: WelcomeController = new WelcomeController();

const gameController: GameController = new GameController();
const userController: UserController = new UserController();
const importController: ImportController = new ImportController();
const registerController: RegisterController = new RegisterController();
const loginController: LoginController = new LoginController();
const registerService: RegisterService = new RegisterService();

// Link to controllers related to the Shopping Cart webpage
const putinCartController: PutinCartController = new PutinCartController();
const deleteFromCartController: DeletefromCartController = new DeletefromCartController();
const loadCartItemsController: LoadCartController = new LoadCartController();
const relatedGamesController: RelatedGamesController = new RelatedGamesController();

const paymentController: PayOrderController = new PayOrderController();

// NOTE: After this line, all endpoints will check for a session.
router.use(sessionMiddleware);

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.delete("/session/expired", (req, res) => welcomeController.deleteExpiredSessions(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));

router.post("/register", (req, res) => registerController.registerUser(req, res));
router.get("/register/verify", (req, res) => registerService.verifyEmail(req, res));
router.post("/login", (req, res) => loginController.loginUser(req, res));

// Routes for Shopping Cart webpage
router.post("/putincart", (req, res) => putinCartController.putinCart(req, res));
router.delete("/deletefromcart", (req, res) => deleteFromCartController.deletefromcart(req, res));
router.get("/relatedgames", (req, res) => relatedGamesController.relatedgames(req, res));
router.get("/loadcart", (req, res) => loadCartItemsController.loadthecart(req, res));

router.post("/payments", (_req, _res) => paymentController.createPayment(_req, _res));

router.get("/import", (_req, _res) => importController.importData(_req, _res));

router.get("/game/:id", (req, res) => gameController.getGame(req, res));
router.get("/games", (req, res) => gameController.getGames(req, res));
router.get("/detail/:id", (req, res) => gameController.getDetails(req, res));

router.get("/admin/users", (req, res) => userController.getUsers(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO: The following endpoints have to be implemented in their own respective controller
router.get("/products", (_req, _res) => {
    throw new Error("Return a list of products");
});

router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
});

router.post("/cart/add", (_req, _res) => {
    throw new Error("Add a product to the cart");
});

router.get("/cart", (_req, _res) => {
    throw new Error("Return a list of products in the cart and the total price");
});

router.get("/verify", (_req, _res) => {
    throw new Error("Verification endpoint not implemented");
});
