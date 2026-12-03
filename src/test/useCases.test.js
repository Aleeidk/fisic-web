import { Comment, COMMENT_MAX_LENGTH } from "../domain/comments/Comment.js";
import { CalculationRecord } from "../domain/history/CalculationRecord.js";
import { ContactMessage } from "../domain/contact/ContactMessage.js";
import { UserProfile } from "../domain/profile/UserProfile.js";
import { SubmitComment } from "../application/comments/SubmitComment.js";
import { GetComments } from "../application/comments/GetComments.js";
import { RecordCalculation } from "../application/history/RecordCalculation.js";
import { GetCalculationHistory } from "../application/history/GetCalculationHistory.js";
import { ClearCalculationHistory } from "../application/history/ClearCalculationHistory.js";
import { SubmitContactMessage } from "../application/contact/SubmitContactMessage.js";
import { UpdateUserProfile } from "../application/profile/UpdateUserProfile.js";
import { SearchContent } from "../application/catalog/SearchContent.js";

test("un comentario vacío es rechazado", () => {
  expect(() => new Comment({ authorName: "Alex", text: "   " })).toThrow(
    "El comentario no puede estar vacío."
  );
});

test("un comentario demasiado largo es rechazado", () => {
  const text = "a".repeat(COMMENT_MAX_LENGTH + 1);
  expect(() => new Comment({ authorName: "Alex", text })).toThrow(
    `El comentario no puede superar los ${COMMENT_MAX_LENGTH} caracteres.`
  );
});

test("el comentario recorta espacios y expone el error de dominio", () => {
  // Sin esto, si el constructor dejara de lanzar, el test seguiría en verde:
  // el test hace 4 afirmaciones (2 de recorte + 2 del error), así que con
  // el constructor sin lanzar solo se cumplirían 2.
  expect.assertions(4);
  const comment = new Comment({ authorName: "  Alex ", text: "  Hola  " });
  expect(comment.text).toBe("Hola");
  expect(comment.authorName).toBe("Alex");

  try {
    new Comment({ authorName: "Alex", text: "" });
  } catch (error) {
    expect(error.name).toBe("DomainError");
    expect(error.code).toBe("comment-empty");
  }
});

test("SubmitComment guarda el comentario mediante el repositorio", async () => {
  const repository = { add: jest.fn().mockResolvedValue({ id: "1" }) };
  const useCase = new SubmitComment({ commentRepository: repository });

  const result = await useCase.execute({
    authorName: "Alex",
    avatarUrl: "",
    text: "Hola a todos",
  });

  expect(repository.add).toHaveBeenCalledTimes(1);
  const saved = repository.add.mock.calls[0][0];
  expect(saved.text).toBe("Hola a todos");
  expect(saved.createdAt).toBeTruthy();
  expect(result).toEqual({ id: "1" });
});

test("GetComments delega en el repositorio", async () => {
  const repository = { list: jest.fn().mockResolvedValue([{ id: "1" }]) };
  const useCase = new GetComments({ commentRepository: repository });

  await expect(useCase.execute()).resolves.toEqual([{ id: "1" }]);
  expect(repository.list).toHaveBeenCalledTimes(1);
});

test("un cálculo sin calculadora o sin descripción es rechazado", () => {
  expect(() => new CalculationRecord({ calculatorId: "", label: "x" })).toThrow(
    "El cálculo no tiene calculadora asociada."
  );
  expect(() => new CalculationRecord({ calculatorId: "mecanica", label: "  " })).toThrow(
    "El cálculo no tiene descripción."
  );
});

test("RecordCalculation persiste un registro normalizado", async () => {
  const historyRepository = { add: jest.fn().mockResolvedValue({ id: "r1" }) };
  const useCase = new RecordCalculation({ historyRepository });

  await useCase.execute({ calculatorId: "mecanica", label: "Velocidad", result: 12 });

  const record = historyRepository.add.mock.calls[0][0];
  expect(record.calculatorId).toBe("mecanica");
  expect(record.label).toBe("Velocidad");
  expect(record.result).toBe("12");
  expect(record.id).toBeNull();
});

test("GetCalculationHistory y ClearCalculationHistory delegan en el historial", async () => {
  const historyRepository = {
    list: jest.fn().mockResolvedValue(["a"]),
    clear: jest.fn().mockResolvedValue(undefined),
  };

  await expect(
    new GetCalculationHistory({ historyRepository }).execute("mecanica")
  ).resolves.toEqual(["a"]);
  await new ClearCalculationHistory({ historyRepository }).execute("mecanica");

  expect(historyRepository.list).toHaveBeenCalledWith("mecanica");
  expect(historyRepository.clear).toHaveBeenCalledWith("mecanica");
});

test("un mensaje de contacto con correo inválido es rechazado", () => {
  expect(
    () => new ContactMessage({ name: "Alex", email: "no-es-correo", message: "Hola" })
  ).toThrow("El correo electrónico no es válido.");
});

test("SubmitContactMessage falla cuando el envío no es correcto", async () => {
  const contactSender = { send: jest.fn().mockResolvedValue({ ok: false }), isConfigured: () => true };
  const useCase = new SubmitContactMessage({ contactSender });

  await expect(
    useCase.execute({ name: "Alex", email: "alex@example.com", message: "Hola" })
  ).rejects.toMatchObject({ code: "contact-send-failed" });
});

test("SubmitContactMessage devuelve ok cuando el envío es correcto", async () => {
  const contactSender = { send: jest.fn().mockResolvedValue({ ok: true }), isConfigured: () => true };
  const useCase = new SubmitContactMessage({ contactSender });

  await expect(
    useCase.execute({ name: "Alex", email: "alex@example.com", message: "Hola" })
  ).resolves.toEqual({ ok: true });
});

test("UserProfile exige identificador y UpdateUserProfile guarda el perfil", async () => {
  expect(() => new UserProfile({ uid: "", email: "a@b.com" })).toThrow(
    "El perfil no tiene identificador."
  );

  const userProfileRepository = { save: jest.fn().mockResolvedValue(undefined) };
  const useCase = new UpdateUserProfile({ userProfileRepository });
  await useCase.execute({ uid: "u1", email: "a@b.com", displayName: "  Alex  " });

  const saved = userProfileRepository.save.mock.calls[0][0];
  expect(saved.uid).toBe("u1");
  expect(saved.displayName).toBe("Alex");
});

test("SearchContent ignora consultas vacías y normaliza acentos", () => {
  // El índice real (SearchIndex.js) usa `route`, no `path`: el fixture debe
  // tener la forma real de los datos o el test no cubre lo que consume la UI.
  const index = [
    { title: "Cinemática", route: "/Cinematica", keywords: ["movimiento"] },
    { title: "Ley de Ohm", route: "/LeyDeOhm", keywords: ["electricidad"] },
  ];
  const useCase = new SearchContent({ index });

  expect(useCase.execute("   ")).toEqual([]);
  expect(useCase.execute("cinematica")).toHaveLength(1);
  expect(useCase.execute("CINEMÁTICA")[0].route).toBe("/Cinematica");
  expect(useCase.execute("electricidad")[0].route).toBe("/LeyDeOhm");
  expect(useCase.execute("cinematica")[0]).not.toHaveProperty("path");
});
