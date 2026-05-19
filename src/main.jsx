import React from 'react';
import { createRoot } from 'react-dom/client';
import { useForm } from 'react-hook-form';

function App() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: "Вася",
      age: 15,
      city: "Нукус"
    }
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <h2>Профиль</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{marginBottom:"10px"}}>
          <input {...register("name")} placeholder="Имя" />
        </div>

        <div style={{marginBottom:"10px"}}>
          <input 
            type="number" 
            {...register("age", { valueAsNumber: true })} 
            placeholder="Возраст" 
          />
        </div>

        <div style={{marginBottom:"10px"}}>
          <input {...register("city")} placeholder="Город" />
        </div>

        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
