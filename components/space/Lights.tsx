export default function Lights() {
  return (
    <>
      {/* Space ambient light */}
      <ambientLight intensity={0.25} />

      {/* Main sunlight */}
      <pointLight
        position={[0, 0, 0]}
        intensity={900}
        distance={300}
        decay={2}
        color="#FFE8A3"
      />

      {/* Soft blue fill light */}
      <pointLight
        position={[80, 40, 30]}
        intensity={20}
        color="#6EA8FF"
      />
    </>
  );
}