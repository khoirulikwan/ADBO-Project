class Vehicle {
    move() {
        console.log("Kendaraan Bergerak");
    }
}

class Car extends Vehicle {
    move() {
        console.log("Mobil Berjalan di jalan raya");
    }
}

class Boat extends Vehicle {
    move() {
        console.log("Kapal Berlayar di Laut");
    }
}

const car = new Car();
const boat = new Boat();

car.move();
boat.move();
