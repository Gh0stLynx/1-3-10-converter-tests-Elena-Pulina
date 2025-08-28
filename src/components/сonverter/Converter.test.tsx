import { screen, fireEvent } from "@testing-library/react";
import App from "../app/App";
import { expect, it, describe } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";
  
  describe("Converter component", () => {
//0
    it("рендерится заголовок", () => {
      renderWithRedux(<App />);
      expect(screen.getByText(/Конвертер валют онлайн/i)).toBeInTheDocument();
    });
//1
    it("отображается заголовок первого блока", () => {
      renderWithRedux(<App />);
      expect(screen.getByText("У меня есть")).toBeInTheDocument();
    });
//2
    it("отображается заголовок второго блока", () => {
      renderWithRedux(<App />);
      expect(screen.getByText("Хочу приобрести")).toBeInTheDocument();
    });
//3
    it("левое поле имеет начальное значение 100", () => {
      renderWithRedux(<App />);
      const inputLeft = screen.getAllByRole("spinbutton")[0] as HTMLInputElement;
      expect(inputLeft.value).toBe("100");
    });
//4
    it("правое поле недоступно для редактирования", () => {
      renderWithRedux(<App />);
      const inputRight = screen.getAllByRole("spinbutton")[1];
      expect(inputRight).toBeDisabled();
    });
//5
    it("правое поле изменяется при изменении левого", () => {
      renderWithRedux(<App />);
      const inputLeft = screen.getAllByRole("spinbutton")[0] as HTMLInputElement;
      const inputRight = screen.getAllByRole("spinbutton")[1] as HTMLInputElement;
  
      fireEvent.change(inputLeft, { target: { value: "200" } });
      expect(inputRight.value).not.toBe("0");
    });
//6
    it("оба поля очищаются при удалении значения в левом", () => {
      renderWithRedux(<App />);
      const inputLeft = screen.getAllByRole("spinbutton")[0] as HTMLInputElement;
      const inputRight = screen.getAllByRole("spinbutton")[1] as HTMLInputElement;
  
      fireEvent.change(inputLeft, { target: { value: "" } });
      expect(inputLeft.value).toBe("");
      expect(inputRight.value).toBe("");
    });
//7
    it("отображаются курсы валют между выбранными валютами", () => {
      renderWithRedux(<App />);
      expect(screen.getByText(/1 RUR =/i)).toBeInTheDocument();
      expect(screen.getByText(/1 USD =/i)).toBeInTheDocument();
    });
//8
    it("есть кнопка обмена валют", () => {
      renderWithRedux(<App />);
      const swapBtn = document.querySelector(".direction__reverse");
      expect(swapBtn).toBeInTheDocument();
    });
//9 
  it("в первом блоке по умолчанию выбрана валюта RUR", () => {
    renderWithRedux(<App />);
    const firstBlockRur = screen.getAllByText("RUR")[0];
    expect(firstBlockRur).toHaveClass("active");
  });
//10
  it("во втором блоке есть валюта RUR (хотя курс к USD)", () => {
    renderWithRedux(<App />);
    const secondBlockRur = screen.getAllByText("RUR")[1];
    expect(secondBlockRur).toBeInTheDocument();
});
});
