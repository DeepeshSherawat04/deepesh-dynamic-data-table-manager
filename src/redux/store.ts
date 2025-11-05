// redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import tableReducer from './slices/tableSlice';
import columnReducer from './slices/columnSlice';

const columnPersistConfig = {
  key: 'columns',
  storage,
  whitelist: ['columns'],
};

const persistedColumnReducer = persistReducer(columnPersistConfig, columnReducer);

export const store = configureStore({
  reducer: {
    table: tableReducer,
    columns: persistedColumnReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;