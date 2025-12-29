import { useState } from 'react';
import { useForm } from 'react-hook-form';
import './SearchBar.scss';

export default function SearchBar({ onSearch }) {
  const [searchDisplayed, setSearchDisplayed] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      searchTerm: '',
    },
    mode: 'onChange',
  });

  const searchTerm = watch('searchTerm');

  const onSubmit = (data) => {
    // La validación del formulario ya asegura que data.searchTerm es válido
    onSearch(data.searchTerm.trim());
    setSearchDisplayed(data.searchTerm.trim());
    reset();
  };

  const handleClearSearch = () => {
    reset();
    setSearchDisplayed('');
    onSearch(''); // Limpiar la búsqueda
  };

  return (
    <div className="search-bar">
      <form className="search-bar__form" onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          className="search-bar__input"
          placeholder="Buscar Pokémon..."
          {...register('searchTerm', {
            minLength: {
              value: 3,
              message: 'La búsqueda debe tener al menos 3 caracteres',
            },
            pattern: {
              value: /.*\S.*/, // Asegura que no sean solo espacios en blanco
              message: 'La búsqueda no puede estar vacía',
            },
          })}
        />
        <button
          type="submit"
          className="search-bar__button"
          disabled={!!errors.searchTerm || !searchTerm}
        >
          Buscar
        </button>
      </form>

      <div className="search-bar__info">
        {searchDisplayed.trim() && (
          <button
            type="button"
            className="search-bar__clear-button"
            onClick={handleClearSearch}
          >
            <span className="search-bar__clear-text">
              Búsqueda activa: "{searchDisplayed}"
            </span>
            <span className="search-bar__clear-icon">×</span>
          </button>
        )}
        {errors.searchTerm && (
          <p className="search-bar__error">{errors.searchTerm.message}</p>
        )}
      </div>
    </div>
  );
}