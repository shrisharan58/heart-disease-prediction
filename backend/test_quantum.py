#!/usr/bin/env python3
"""
Test IBM Quantum connection and real quantum hardware
"""
from qiskit import QuantumCircuit
from qiskit_aer import Aer
from qiskit_ibm_runtime import QiskitRuntimeService
import time

def test_ibm_connection():
    """Test connection to IBM Quantum cloud"""
    try:
        print("Loading IBM Quantum account...")
        service = QiskitRuntimeService()
        
        # Create a simple quantum circuit
        print("Creating quantum circuit...")
        qc = QuantumCircuit(2)
        qc.h(0)  # superposition
        qc.cx(0, 1)  # entanglement
        qc.measure_all()
        
        print("Circuit created:")
        print(qc.draw(output='text'))
        
        # Try to run on real hardware
        print("\nLooking for available quantum computers...")
        real_backends = service.backends(
            filters=lambda x: not x.configuration().simulator and x.status().operational
        )
        
        if real_backends:
            from qiskit.providers.ibmq import least_busy
            backend = least_busy(real_backends)
            
            print(f"Using real quantum computer: {backend.name()}")
            print(f"Qubits: {backend.configuration().n_qubits}")
            print(f"Queue: {backend.status().pending_jobs} jobs")
            
            # Submit job to real quantum computer
            print("Submitting job to real quantum computer...")
            job = backend.run(qc, shots=100)
            
            print("Job submitted! Waiting for results...")
            print("This may take a few minutes due to queue...")
            
            # Wait for job to complete
            result = job.result()
            counts = result.get_counts()
            
            print("REAL Quantum test successful!")
            print(f"Results: {counts}")
            print(f"Job ID: {job.job_id()}")
            return True
            
        else:
            print("No real quantum backends available")
            return False
        
    except Exception as e:
        print(f"Real quantum test failed: {e}")
        
        # Test with simulator as fallback
        print("\nTesting with quantum simulator...")
        backend = Aer.get_backend('qasm_simulator')
        job = backend.run(qc, shots=100)
        result = job.result()
        counts = result.get_counts()
        
        print("Simulator test successful!")
        print(f"Results: {counts}")
        return False

def test_quantum_heart_prediction():
    """Test quantum circuit for heart disease prediction"""
    try:
        print("\nTesting Quantum Heart Disease Prediction Circuit...")
        
        # Create a more complex circuit for heart disease prediction
        qc = QuantumCircuit(4)  # 4 qubits for heart disease features
        
        # Encode heart disease features as quantum states
        # Age, Blood Pressure, Cholesterol, Heart Rate
        qc.ry(0.5, 0)  # Age encoding
        qc.ry(1.2, 1)  # Blood pressure encoding
        qc.ry(0.8, 2)  # Cholesterol encoding
        qc.ry(1.5, 3)  # Heart rate encoding
        
        # Add entanglement for feature correlation
        qc.cx(0, 1)  # Age-BP correlation
        qc.cx(1, 2)  # BP-Cholesterol correlation
        qc.cx(2, 3)  # Cholesterol-Heart Rate correlation
        
        # Add measurement
        qc.measure_all()
        
        print("Heart Disease Quantum Circuit:")
        print(qc.draw(output='text'))
        
        # Run on simulator first
        backend = Aer.get_backend('qasm_simulator')
        job = backend.run(qc, shots=1024)
        result = job.result()
        counts = result.get_counts()
        
        print(f"Simulator Results: {counts}")
        
        # Analyze quantum state for heart disease risk
        total_measurements = sum(counts.values())
        risk_score = 0
        
        for state, count in counts.items():
            ones_count = state.count('1')
            state_risk = ones_count / 4  # 4 qubits
            weight = count / total_measurements
            risk_score += state_risk * weight
        
        print(f"Quantum Heart Disease Risk Score: {risk_score:.2%}")
        
        if risk_score > 0.6:
            print("HIGH RISK - Consult cardiologist")
        elif risk_score > 0.3:
            print("MEDIUM RISK - Regular monitoring")
        else:
            print("LOW RISK - Maintain healthy lifestyle")
        
        return True
        
    except Exception as e:
        print(f"Heart prediction test failed: {e}")
        return False

if __name__ == "__main__":
    print("Heart Disease Predictor - Quantum Test Suite")
    print("=" * 60)
    
    # Test basic IBM connection
    print("1. Testing IBM Quantum Connection...")
    ibm_success = test_ibm_connection()
    
    # Test heart disease quantum circuit
    print("\n2. Testing Heart Disease Quantum Circuit...")
    heart_success = test_quantum_heart_prediction()
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY:")
    print(f"   IBM Quantum Connection: {'SUCCESS' if ibm_success else 'FAILED'}")
    print(f"   Heart Disease Circuit: {'SUCCESS' if heart_success else 'FAILED'}")
    
    if ibm_success:
        print("\nYour app is ready to use REAL quantum computers!")
        print("Set use_cloud=True in quantum_engine.py to enable real quantum hardware")
    else:
        print("\nUsing quantum simulator only")
        print("Your app will still work with quantum circuits on local simulator")
