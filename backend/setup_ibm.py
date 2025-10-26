#!/usr/bin/env python3
"""
IBM Quantum Account Setup for Heart Disease Prediction App
"""
from qiskit_ibm_runtime import QiskitRuntimeService
import os

def setup_ibm_quantum_account():
    print("IBM Quantum Account Setup")
    print("=" * 50)
    
    # Your IBM Quantum API Token
    API_TOKEN = "Hk5dDgnMBT0kjEMARzp5KC3SkG0DJPKP-0dkvi4T9tRh"
    
    # Check if already configured
    try:
        service = QiskitRuntimeService()
        print("IBM Quantum account already configured!")
        return True
    except:
        pass
    
    try:
        # Save the account with your token
        QiskitRuntimeService.save_account(channel="ibm_quantum_platform", token=API_TOKEN, overwrite=True)
        
        # Verify it works
        service = QiskitRuntimeService()
        
        # Show available backends
        backends = service.backends()
        
        print(f"IBM Quantum account configured successfully!")
        print(f"Available quantum computers: {len(backends)}")
        
        # Show some available quantum computers
        print("\nAvailable Quantum Processors:")
        for backend in backends[:5]:  # Show first 5
            if not backend.configuration().simulator:
                status = backend.status()
                print(f"   - {backend.name()} - {backend.configuration().n_qubits} qubits - {status.pending_jobs} queued jobs")
        
        return True
        
    except Exception as e:
        print(f"Failed to setup IBM Quantum: {e}")
        print("Using quantum simulator instead.")
        return False

def test_quantum_connection():
    """Test connection to IBM Quantum"""
    try:
        service = QiskitRuntimeService()
        
        # Get real quantum computers
        real_backends = service.backends(
            filters=lambda x: not x.configuration().simulator and x.status().operational
        )
        
        if real_backends:
            # Get least busy backend
            from qiskit.providers.ibmq import least_busy
            backend = least_busy(real_backends)
            print(f"Connected to: {backend.name()}")
            print(f"Qubits: {backend.configuration().n_qubits}")
            print(f"Queue: {backend.status().pending_jobs} jobs")
            return True
        else:
            print("No real quantum backends available")
            return False
            
    except Exception as e:
        print(f"Connection test failed: {e}")
        return False

if __name__ == "__main__":
    print("Heart Disease Predictor - IBM Quantum Setup")
    print("=" * 50)
    
    if setup_ibm_quantum_account():
        print("\nTesting quantum connection...")
        test_quantum_connection()
        
        print("\nSetup complete! Your app can now use REAL quantum computers!")
        print("To use real quantum hardware, set use_cloud=True in quantum_engine.py")
    else:
        print("\nUsing quantum simulator only.")
        print("You can still run quantum circuits, but on local simulator.")
