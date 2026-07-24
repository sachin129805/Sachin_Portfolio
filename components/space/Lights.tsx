export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.45} />

      <pointLight
        position={[0,0,0]}
        intensity={600}
        color="#FFD56A"
      />

      <pointLight
        position={[40,30,20]}
        intensity={8}
        color="#88AAFF"
      />
    </>
  );
}