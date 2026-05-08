import { createContext, useContext, useReducer } from 'react'

const initialState = {
  step: 0,
  posterType: null,
  style: null,
  details: { title: '', subtitle: '', date: '', time: '', venue: '', organizer: '', extra: '', description: '' },
  options: { colorScheme: 'vibrant', customColors: '', size: 'portrait_2x3', layout: 'centered', mood: '', textPlacement: 'center' },
  generatedPrompt: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_STEP': return { ...state, step: action.payload }
    case 'SET_POSTER_TYPE': return { ...state, posterType: action.payload }
    case 'SET_STYLE': return { ...state, style: action.payload }
    case 'SET_DETAILS': return { ...state, details: { ...state.details, ...action.payload } }
    case 'SET_OPTIONS': return { ...state, options: { ...state.options, ...action.payload } }
    case 'SET_PROMPT': return { ...state, generatedPrompt: action.payload }
    case 'RESET': return { ...initialState }
    default: return state
  }
}

const BuilderContext = createContext()

export function BuilderProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <BuilderContext.Provider value={{ state, dispatch }}>
      {children}
    </BuilderContext.Provider>
  )
}

export function useBuilder() {
  return useContext(BuilderContext)
}
