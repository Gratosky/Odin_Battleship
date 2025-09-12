import { Ship } from "./ship_class";

describe("Ship", () => {
  //Ship length
  test("A new ship object should be created with the correct length", () => {
    const ship = new Ship(4);
    expect(ship.length).toBe(4);
  });

  //Hits
  test("A new ship should be created with 0 hits", () => {
    //Arrange
    const ship = new Ship(3);
    //Assert
    expect(ship.hits).toBe(0);
  });

  //Hits increase
  test("The hit() method should increase the hit count", () => {
    //Arrange
    const ship = new Ship(4);
    //Act: Call method we want to use
    ship.hit();
    //Assert
    expect(ship.hits).toBe(1);
  });

  test("Ship should sink when hits are more or equal to ship length", () => {
    //Arrange
    const destroyer = new Ship(2);

    //Act
    destroyer.hit();
    expect(destroyer.isSunk).toBe(false);
    destroyer.hit();

    //Assert
    expect(destroyer.isSunk).toBe(true);
  });

  //IsSunk
  test("A new ship should be created to stay afloat", () => {
    const ship = new Ship(4);
    expect(ship.isSunk).toBe(false);
  });
});
