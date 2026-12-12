#include <ESP32Servo.h>

const int LED = 13;
const int SERVO = 18;

Servo cuello;

void setup() {
  pinMode(LED, OUTPUT);
  cuello.attach(SERVO);
}

void loop() {
  cuello.write(0);
  digitalWrite(LED, HIGH);
  delay(1000);

  cuello.write(90);
  delay(1000);

  cuello.write(180);
  digitalWrite(LED, LOW);
  delay(1000);

  cuello.write(90);
  delay(1000);
}